package com.taskflow.task;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
public interface TaskRepository extends JpaRepository<Task,Long> { List<Task> findAllByOwnerEmailOrderByCreatedAtDesc(String email); java.util.Optional<Task> findByIdAndOwnerEmail(Long id,String email); }
