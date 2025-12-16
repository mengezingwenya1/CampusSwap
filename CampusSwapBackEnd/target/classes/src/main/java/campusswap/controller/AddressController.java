package campusswap.controller;

import campusswap.domain.Address;
import campusswap.service.IAddressService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/address")
public class AddressController {

    private final IAddressService addressService;

    @Autowired
    public AddressController(IAddressService addressService) {
        this.addressService = addressService;
    }

    // CREATE
    @PostMapping("/create")
    public Address create(@RequestBody Address address) {
        return addressService.create(address);
    }

    // READ
    @GetMapping("/read/{id}")
    public Address read(@PathVariable Long id) {
        return addressService.read(id);
    }

    // UPDATE
    @PostMapping("/update")
    public Address update(@RequestBody Address address) {
        return addressService.update(address);
    }

    // DELETE
//    @DeleteMapping("/delete/{id}")
//    public boolean delete(@PathVariable Long id) {
//        return addressService.delete(id);
//    }

    // GET ALL
    @GetMapping("/all")
    public List<Address> getAll() {
        return addressService.getAll();
    }
}
