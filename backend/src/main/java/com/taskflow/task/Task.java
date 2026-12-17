package com.taskflow.task;
import com.taskflow.user.AppUser;
import jakarta.persistence.*;
import java.time.Instant;
@Entity @Table(name="tasks")
public class Task {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(nullable=false,length=160) private String title;
 @Column(length=2000) private String description;
 @Enumerated(EnumType.STRING) @Column(nullable=false,length=20) private TaskStatus status=TaskStatus.TODO;
 @ManyToOne(fetch=FetchType.LAZY,optional=false) @JoinColumn(name="owner_id") private AppUser owner;
 @Column(nullable=false,updatable=false) private Instant createdAt=Instant.now();
 @Column(nullable=false) private Instant updatedAt=Instant.now();
 protected Task(){}
 public Task(String title,String description,TaskStatus status,AppUser owner){this.title=title;this.description=description;this.status=status==null?TaskStatus.TODO:status;this.owner=owner;}
 @PreUpdate void onUpdate(){updatedAt=Instant.now();}
 public Long getId(){return id;} public String getTitle(){return title;} public String getDescription(){return description;} public TaskStatus getStatus(){return status;} public Instant getCreatedAt(){return createdAt;} public Instant getUpdatedAt(){return updatedAt;}
 public void update(String title,String description,TaskStatus status){this.title=title;this.description=description;this.status=status==null?this.status:status;}
}
