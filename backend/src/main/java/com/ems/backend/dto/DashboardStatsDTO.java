package com.ems.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import java.util.List;
import java.util.Map;

@Data
@AllArgsConstructor
public class DashboardStatsDTO {
    private long totalEmployees;
    private long totalDepartments;
    private Map<String, Long> employeesByDepartment;
    private List<EmployeeResponseDTO> recentlyJoined;
}