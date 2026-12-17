package com.taskflow.task;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/tasks")
public class TaskController {
 private final TaskService service;public TaskController(TaskService service){this.service=service;}
 @GetMapping public List<TaskDtos.TaskResponse> list(Authentication a){return service.list(a.getName());}
 @PostMapping @ResponseStatus(HttpStatus.CREATED) public TaskDtos.TaskResponse create(@Valid @RequestBody TaskDtos.TaskRequest r,Authentication a){return service.create(r,a.getName());}
 @PutMapping("/{id}") public TaskDtos.TaskResponse update(@PathVariable Long id,@Valid @RequestBody TaskDtos.TaskRequest r,Authentication a){return service.update(id,r,a.getName());}
 @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable Long id,Authentication a){service.delete(id,a.getName());}
}
