package com.taskflow.task;
import jakarta.validation.constraints.*;
import java.time.Instant;
public class TaskDtos {
 public record TaskRequest(@NotBlank @Size(max=160) String title,@Size(max=2000) String description,TaskStatus status){}
 public record TaskResponse(Long id,String title,String description,TaskStatus status,Instant createdAt,Instant updatedAt){}
}
