package com.mindmatrix.seed;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.mindmatrix.model.*;
import com.mindmatrix.repository.*;
import com.mindmatrix.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;

import java.io.InputStream;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Component
public class DataSeeder implements CommandLineRunner {

    @Autowired private QuizQuestionRepository quizRepo;
    @Autowired private DebugProblemRepository debugRepo;
    @Autowired private DsaProblemRepository dsaRepo;
    @Autowired private UserRepository userRepo;
    @Autowired private AuthService authService;

    private final ObjectMapper mapper = new ObjectMapper();

    @Override
    public void run(String... args) {
        seedAdminUser();
        seedQuizQuestions();
        seedDebugProblems();
        seedDsaProblems();
        System.out.println("[DataSeeder] Database seeding complete!");
    }

    private void seedAdminUser() {
        Optional<User> adminOpt = userRepo.findByEmail("admin@mindmatrix.com");
        String hashedPassword = authService.hashPassword("admin123");
        if (adminOpt.isPresent()) {
            User admin = adminOpt.get();
            admin.setPassword(hashedPassword);
            userRepo.save(admin);
            System.out.println("[DataSeeder] Admin user updated.");
            return;
        }
        userRepo.save(new User("admin@mindmatrix.com", hashedPassword, "Admin", "ADMIN"));
        System.out.println("[DataSeeder] Seeded admin user.");
    }

    private void seedQuizQuestions() {
        if (quizRepo.count() > 0) { System.out.println("[DataSeeder] Quiz questions exist, skipping."); return; }
        try {
            InputStream is = new ClassPathResource("seed-quiz.json").getInputStream();
            List<QuizQuestion> questions = mapper.readValue(is, new TypeReference<List<QuizQuestion>>() {});
            quizRepo.saveAll(questions);
            System.out.println("[DataSeeder] Seeded " + questions.size() + " quiz questions.");
        } catch (Exception e) { System.err.println("[DataSeeder] Failed to seed quiz: " + e.getMessage()); }
    }

    private void seedDebugProblems() {
        if (debugRepo.count() > 0) { System.out.println("[DataSeeder] Debug problems exist, skipping."); return; }
        try {
            InputStream is = new ClassPathResource("seed-debug.json").getInputStream();
            List<DebugProblem> problems = mapper.readValue(is, new TypeReference<List<DebugProblem>>() {});
            debugRepo.saveAll(problems);
            System.out.println("[DataSeeder] Seeded " + problems.size() + " debug problems.");
        } catch (Exception e) { System.err.println("[DataSeeder] Failed to seed debug: " + e.getMessage()); }
    }

    private void seedDsaProblems() {
        if (dsaRepo.count() > 0) { System.out.println("[DataSeeder] DSA problems exist, skipping."); return; }
        try {
            InputStream is = new ClassPathResource("seed-dsa.json").getInputStream();
            List<DsaProblem> problems = mapper.readValue(is, new TypeReference<List<DsaProblem>>() {});
            dsaRepo.saveAll(problems);
            System.out.println("[DataSeeder] Seeded " + problems.size() + " DSA problems.");
        } catch (Exception e) { System.err.println("[DataSeeder] Failed to seed DSA: " + e.getMessage()); }
    }
}
