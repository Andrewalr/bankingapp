package com.fdmgroup.SpringBootBankApp;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fdmgroup.SpringBootBankApp.controller.CustomerController;
import com.fdmgroup.SpringBootBankApp.dto.*;
import com.fdmgroup.SpringBootBankApp.service.CustomerService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.AutoConfigureDataJpa;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(CustomerController.class)
@AutoConfigureDataJpa
class CustomerControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private CustomerService customerService;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void testCreateCustomer() throws Exception {
        AddressDTO addressDTO = new AddressDTO("123 Main St", "M5H 1A1", "Toronto", "ON");
        CustomerRequestDTO request = new CustomerRequestDTO("John Doe", "PERSON", addressDTO);

        CustomerResponseDTO response = new CustomerResponseDTO(1L, "John Doe", addressDTO);

        when(customerService.createCustomer(any())).thenReturn(response);

        mockMvc.perform(post("/api/customers")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.customerId").value(1))
                .andExpect(jsonPath("$.name").value("John Doe"))
                .andExpect(jsonPath("$.address.city").value("Toronto"));
    }
}
