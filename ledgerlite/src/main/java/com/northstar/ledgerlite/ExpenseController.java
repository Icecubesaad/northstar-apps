package com.northstar.ledgerlite;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.util.*;
import java.util.stream.Collectors;

@RestController
class ExpenseController {
    private final ExpenseService service;
    ExpenseController(ExpenseService service) { this.service=service; }
    @GetMapping("/health") Map<String,String> health() { return Map.of("status","ok"); }
    @GetMapping("/expenses") List<Expense> list() { return service.list(); }
    @PostMapping("/expenses") ResponseEntity<Expense> create(@Valid @RequestBody ExpenseRequest r) { return ResponseEntity.status(HttpStatus.CREATED).body(service.create(r)); }
    @GetMapping("/expenses/totals") Map<String,BigDecimal> totals() { return service.totals(); }
    @GetMapping("/expenses/{id}") Expense get(@PathVariable long id) { return service.get(id); }
    @PutMapping("/expenses/{id}") Expense update(@PathVariable long id,@Valid @RequestBody ExpenseRequest r) { return service.update(id,r); }
    @DeleteMapping("/expenses/{id}") ResponseEntity<Void> delete(@PathVariable long id) { service.delete(id); return ResponseEntity.noContent().build(); }
}

@RestControllerAdvice
class ApiErrors {
    @ExceptionHandler(MethodArgumentNotValidException.class)
    ResponseEntity<Map<String,String>> invalid(MethodArgumentNotValidException e) {
        String details=e.getBindingResult().getFieldErrors().stream().map(x->x.getField()+" "+x.getDefaultMessage()).distinct().collect(Collectors.joining(", "));
        return ResponseEntity.badRequest().body(Map.of("error","invalid request","details",details));
    }
    @ExceptionHandler(org.springframework.http.converter.HttpMessageNotReadableException.class)
    ResponseEntity<Map<String,String>> malformed() { return ResponseEntity.badRequest().body(Map.of("error","invalid JSON or date; expected YYYY-MM-DD")); }
}
