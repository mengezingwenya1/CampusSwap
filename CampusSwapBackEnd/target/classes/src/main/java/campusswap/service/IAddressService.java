package campusswap.service;

import campusswap.domain.Address;
import java.util.List;

public interface IAddressService {

    Address create(Address address);
    Address read(Long id);
    Address update(Address address);
    // boolean delete(Long id);
    List<Address> getAll();
}
