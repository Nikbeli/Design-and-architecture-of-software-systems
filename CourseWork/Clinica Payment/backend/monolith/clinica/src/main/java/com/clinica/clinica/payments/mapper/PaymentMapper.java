package com.clinica.clinica.payments.mapper;

import org.mapstruct.*;

import com.clinica.clinica.payments.entity.Payment;
import com.clinica.clinica.contracts.entity.Contract;
import com.clinica.clinica.payments.dto.*;

import java.util.List;

@Mapper(componentModel = MappingConstants.ComponentModel.SPRING)
public interface PaymentMapper {
    @Mapping(source = "contract", target = "contract", qualifiedByName = "contractToId")
    PaymentGet fromPayment(Payment Payment);

    @Mapping(source = "contract", target = "contract", qualifiedByName = "idToContract")
    Payment PaymentPaymentGet(PaymentGet PaymentGet);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "contract.id", source = "contract")
    @Mapping(target = "status", ignore = true)
    @Mapping(target = "receiptFilePath", ignore = true)
    @Mapping(target = "paidAt", ignore = true)
    @Mapping(source = "contract", target = "contract", qualifiedByName = "idToContract")
    Payment toPayment(PaymentCreate PaymentCreate);

    List<PaymentGet> toListPaymentGet(List<Payment> Payments);

     @Named("contractToId")
    default Long contractToId(Contract contract) {
        return contract != null ? contract.getId() : null;
    }

    @Named("idToContract")
    default Contract idToContract(Long id) {
        if (id == null) return null;
        Contract contract = new Contract();
        contract.setId(id);
        return contract;
    }
}
