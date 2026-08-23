package com.ems.backend.controller;

import com.ems.backend.dto.DashboardStatsDTO;
import com.ems.backend.dto.EmployeeResponseDTO;
import com.ems.backend.entity.Employee;
import com.ems.backend.repository.DepartmentRepository;
import com.ems.backend.repository.EmployeeRepository;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final EmployeeRepository employeeRepository;
    private final DepartmentRepository departmentRepository;

    public DashboardController(EmployeeRepository employeeRepository, DepartmentRepository departmentRepository) {
        this.employeeRepository = employeeRepository;
        this.departmentRepository = departmentRepository;
    }

    @GetMapping("/stats")
    public ResponseEntity<DashboardStatsDTO> getStats() {
        long totalEmployees = employeeRepository.count();
        long totalDepartments = departmentRepository.count();

        List<Employee> allEmployees = employeeRepository.findAll();

        Map<String, Long> employeesByDepartment = allEmployees.stream()
                .filter(e -> e.getDepartment() != null)
                .collect(Collectors.groupingBy(e -> e.getDepartment().getName(), Collectors.counting()));

        List<Employee> recent = employeeRepository.findTop5ByOrderByDateOfJoiningDesc(PageRequest.of(0, 5));
        List<EmployeeResponseDTO> recentDTOs = recent.stream().map(this::toDTO).collect(Collectors.toList());

        DashboardStatsDTO stats = new DashboardStatsDTO(totalEmployees, totalDepartments, employeesByDepartment, recentDTOs);
        return ResponseEntity.ok(stats);
    }

    private EmployeeResponseDTO toDTO(Employee employee) {
        EmployeeResponseDTO dto = new EmployeeResponseDTO();
        dto.setId(employee.getId());
        dto.setFirstName(employee.getFirstName());
        dto.setLastName(employee.getLastName());
        dto.setEmail(employee.getEmail());
        dto.setPhone(employee.getPhone());
        dto.setDateOfJoining(employee.getDateOfJoining());
        dto.setSalary(employee.getSalary());
        dto.setDepartmentName(employee.getDepartment() != null ? employee.getDepartment().getName() : null);
        return dto;
    }
}