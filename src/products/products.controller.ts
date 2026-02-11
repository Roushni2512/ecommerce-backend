import { Controller, Post, Get, Put, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { ProductsService } from './products.service';
import { Product } from './product.entity';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';

@Controller('products')
export class ProductsController {
  constructor(private productsService: ProductsService) {}

  // CREATE PRODUCT (ADMIN ONLY)
  @Post()
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('ADMIN')
  create(@Body() productData: Partial<Product>) {
    return this.productsService.create(productData);
  }

  // GET ALL PRODUCTS (Public)
  @Get()
  findAll() {
    return this.productsService.findAll();
  }

  // GET ONE PRODUCT (Public)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productsService.findOne(Number(id));
  }

  // UPDATE PRODUCT (ADMIN ONLY)
  @Put(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('ADMIN')
  update(
    @Param('id') id: string,
    @Body() updateData: Partial<Product>,
  ) {
    return this.productsService.update(Number(id), updateData);
  }

  // DELETE PRODUCT (ADMIN ONLY)
  @Delete(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('ADMIN')
  remove(@Param('id') id: string) {
    return this.productsService.remove(Number(id));
  }
}
