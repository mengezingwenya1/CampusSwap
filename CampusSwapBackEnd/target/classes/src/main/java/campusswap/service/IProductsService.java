package campusswap.service;

import campusswap.domain.Products;
import campusswap.domain.User;

import java.util.List;

public interface IProductsService  {
        Products create(Products product, User seller);
        Products read(Long id);
        Products update(Products product);
        List<Products> getAllProducts();
        List<Products> getProductsByUser(Long sellerId);
    }

