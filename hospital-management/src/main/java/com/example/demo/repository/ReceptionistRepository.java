package com.example.demo.repository;

import com.example.demo.model.Receptionist;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ReceptionistRepository
        extends JpaRepository<Receptionist, Long> {

    Receptionist findByUsername(String username);
}
