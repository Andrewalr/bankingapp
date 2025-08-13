// AccountResponseDTO.java
package com.fdmgroup.SpringBootBankApp.dto;

import java.math.BigDecimal;

public class AccountResponseDTO {
    private Long accountId;
    private BigDecimal balance;
    private String accountType;

    private Double interestRate;       // only for SavingsAccount
    private Integer nextCheckNumber;   // only for CheckingAccount
    private Long customerId;

    public AccountResponseDTO() {}

    public AccountResponseDTO(Long accountId, BigDecimal balance, String accountType) {
        this.accountId = accountId;
        this.balance = balance;
        this.accountType = accountType;
    }

    // getters/setters…
    public Long getAccountId() { return accountId; }
    public void setAccountId(Long accountId) { this.accountId = accountId; }

    public BigDecimal getBalance() { return balance; }
    public void setBalance(BigDecimal balance) { this.balance = balance; }

    public String getAccountType() { return accountType; }
    public void setAccountType(String accountType) { this.accountType = accountType; }

    public Double getInterestRate() { return interestRate; }
    public void setInterestRate(Double interestRate) { this.interestRate = interestRate; }

    public Integer getNextCheckNumber() { return nextCheckNumber; }
    public void setNextCheckNumber(Integer nextCheckNumber) { this.nextCheckNumber = nextCheckNumber; }

    public Long getCustomerId() { return customerId; }
    public void setCustomerId(Long customerId) { this.customerId = customerId; }
}
