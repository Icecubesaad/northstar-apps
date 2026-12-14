package com.northstar.ledgerlite;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import static org.hamcrest.Matchers.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class LedgerLiteApplicationTests {
    @Autowired MockMvc mvc;
    @Autowired ExpenseService service;
    @BeforeEach void reset() { service.clear(); }

    @Test void expenseCrudAndCategoryTotals() throws Exception {
        mvc.perform(post("/expenses").contentType(MediaType.APPLICATION_JSON).content("{\"description\":\"Coffee\",\"amount\":4.50,\"category\":\"Food\",\"date\":\"2026-12-01\"}"))
            .andExpect(status().isCreated()).andExpect(jsonPath("$.id").value(1));
        mvc.perform(post("/expenses").contentType(MediaType.APPLICATION_JSON).content("{\"description\":\"Lunch\",\"amount\":12.00,\"category\":\"Food\",\"date\":\"2026-12-02\"}"))
            .andExpect(status().isCreated());
        mvc.perform(get("/expenses")).andExpect(status().isOk()).andExpect(jsonPath("$", hasSize(2)));
        mvc.perform(get("/expenses/totals")).andExpect(status().isOk()).andExpect(jsonPath("$.Food").value(16.5));
        mvc.perform(put("/expenses/1").contentType(MediaType.APPLICATION_JSON).content("{\"description\":\"Tea\",\"amount\":3.25,\"category\":\"Food\",\"date\":\"2026-12-03\"}"))
            .andExpect(status().isOk()).andExpect(jsonPath("$.description").value("Tea"));
        mvc.perform(get("/expenses/1")).andExpect(status().isOk()).andExpect(jsonPath("$.amount").value(3.25));
        mvc.perform(delete("/expenses/1")).andExpect(status().isNoContent());
        mvc.perform(get("/expenses/1")).andExpect(status().isNotFound());
    }

    @Test void rejectsInvalidAmountAndMalformedDate() throws Exception {
        mvc.perform(post("/expenses").contentType(MediaType.APPLICATION_JSON).content("{\"description\":\"\",\"amount\":-1,\"category\":\"\",\"date\":\"2026-12-01\"}"))
            .andExpect(status().isBadRequest()).andExpect(jsonPath("$.error").value("invalid request"));
        mvc.perform(post("/expenses").contentType(MediaType.APPLICATION_JSON).content("{\"description\":\"A\",\"amount\":1,\"category\":\"Other\",\"date\":\"bad\"}"))
            .andExpect(status().isBadRequest());
    }

    @Test void healthEndpoint() throws Exception {
        mvc.perform(get("/health")).andExpect(status().isOk()).andExpect(jsonPath("$.status").value("ok"));
    }
}
