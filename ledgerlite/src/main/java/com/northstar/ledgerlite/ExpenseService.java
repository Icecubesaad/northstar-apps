package com.northstar.ledgerlite;
import java.math.BigDecimal;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;
import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
@Service class ExpenseService {
 private final Map<Long,Expense> data=new ConcurrentHashMap<>();
 private final AtomicLong ids=new AtomicLong();
 List<Expense> list(){return data.values().stream().sorted(Comparator.comparingLong(x->x.id)).toList();}
 Expense get(long id){Expense e=data.get(id);if(e==null)throw new ResponseStatusException(HttpStatus.NOT_FOUND,"Expense not found");return e;}
 Expense create(ExpenseRequest r){return save(ids.incrementAndGet(),r);}
 Expense update(long id,ExpenseRequest r){get(id);return save(id,r);}
 void delete(long id){if(data.remove(id)==null)throw new ResponseStatusException(HttpStatus.NOT_FOUND,"Expense not found");}
 private Expense save(long id,ExpenseRequest r){Expense e=new Expense();e.id=id;e.description=r.description.trim();e.amount=r.amount;e.category=r.category.trim();e.date=r.date;data.put(id,e);return e;}
 Map<String,BigDecimal> totals(){Map<String,BigDecimal> out=new TreeMap<>();for(Expense e:data.values())out.merge(e.category,e.amount,BigDecimal::add);return out;}
 void clear(){data.clear();ids.set(0);}
}
