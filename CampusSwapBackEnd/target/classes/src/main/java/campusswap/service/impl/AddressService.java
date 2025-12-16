package campusswap.service.impl;

import campusswap.domain.Address;
import campusswap.repository.AddressRepo;
import campusswap.service.IAddressService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AddressService implements IAddressService {

    private final AddressRepo addressRepo;

    @Autowired
    public AddressService(AddressRepo addressRepo) {
        this.addressRepo = addressRepo;
    }

    @Override
    public Address create(Address address) {
        return addressRepo.save(address);
    }

    @Override
    public Address read(Long id) {
        return addressRepo.findById(id).orElse(null);
    }

    @Override
    public Address update(Address address) {
        return addressRepo.save(address);
    }

//    @Override
//    public boolean delete(Long id) {
//        if (addressRepo.existsById(id)) {
//            addressRepo.deleteById(id);
//            return true;
//        }
//        return false;
//    }

    @Override
    public List<Address> getAll() {
        return addressRepo.findAll();
    }
}
