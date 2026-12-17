package com.taskflow.task;
import com.taskflow.user.UserRepository;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
@Service
public class TaskService {
 private final TaskRepository tasks;private final UserRepository users;
 public TaskService(TaskRepository tasks,UserRepository users){this.tasks=tasks;this.users=users;}
 public List<TaskDtos.TaskResponse> list(String email){return tasks.findAllByOwnerEmailOrderByCreatedAtDesc(email).stream().map(this::dto).toList();}
 public TaskDtos.TaskResponse create(TaskDtos.TaskRequest r,String email){var owner=users.findByEmail(email).orElseThrow();return dto(tasks.save(new Task(r.title().trim(),r.description(),r.status(),owner)));}
 public TaskDtos.TaskResponse update(Long id,TaskDtos.TaskRequest r,String email){Task t=owned(id,email);t.update(r.title().trim(),r.description(),r.status());return dto(tasks.save(t));}
 public void delete(Long id,String email){tasks.delete(owned(id,email));}
 private Task owned(Long id,String email){return tasks.findByIdAndOwnerEmail(id,email).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Task not found"));}
 private TaskDtos.TaskResponse dto(Task t){return new TaskDtos.TaskResponse(t.getId(),t.getTitle(),t.getDescription(),t.getStatus(),t.getCreatedAt(),t.getUpdatedAt());}
}
