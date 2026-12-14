package com.northstar.ledgerlite;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
@SpringBootApplication public class LedgerLiteApplication {
 public static void main(String[] args){SpringApplication.run(LedgerLiteApplication.class,args);}
}
class ExpenseRequest {
 @NotBlank public String description;
 @NotNull @Positive @Digits(integer=10,fraction=2) public BigDecimal amount;
 @NotBlank public String category;
 @NotNull public LocalDate date;
}
class Expense { public long id; public String description; public BigDecimal amount; public String category; public LocalDate date; }
