package campusswap.service.impl;

import campusswap.domain.Products;
import campusswap.domain.User;
import campusswap.repository.ProductsRepo;
import campusswap.service.IProductsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductsService implements IProductsService {

    private final ProductsRepo productsRepo;

    @Autowired
    public ProductsService(ProductsRepo productsRepo) {
        this.productsRepo = productsRepo;
    }

    @Override
    public Products create(Products product, User seller) {
        // Use the Builder to enforce seller assignment
        Products productToSave = new Products.Builder()
                .copy(product)
                .withSeller(seller)  // always set the seller
                .build();

        return productsRepo.save(productToSave);
    }


    @Override
    public Products read(Long id) {
        return productsRepo.findById(id).orElse(null);
    }

    @Override
    public Products update(Products product) {
        return productsRepo.save(product);
    }


    @Override
    public List<Products> getAllProducts() {
        return productsRepo.findAll();
    }

    @Override
    public List<Products> getProductsByUser(Long sellerId) {
        return productsRepo.findBySellerId(sellerId);
    }
}
