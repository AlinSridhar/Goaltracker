package com.Alin.TrackGoal;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@RestController
@RequestMapping("/api/goals")
@CrossOrigin(origins = "http://localhost:5173")
public class GoalController {
    @Autowired
    GoalRepository repo;
    @PostMapping
    public ResponseEntity<Goal> addGoal(@RequestBody Goal goal) {
        Goal savedGoal = repo.save(goal);
        return ResponseEntity.ok(savedGoal);
    }
    @GetMapping
    public List<Goal> getGoals()
    {
        return repo.findAll();
    }
}
