package com.ems.backend.dto;

import lombok.Data;
import java.time.LocalDate;

@Data
public class EmployeeRequestDTO {
    private String firstName;
    private String lastName;
    private String email;
    private String phone;
    private LocalDate dateOfJoining;
    private Double salary;
    private Long departmentId;
}