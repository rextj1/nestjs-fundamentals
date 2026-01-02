import { Body, Controller, Get, HttpCode, Param, ParseBoolPipe, ParseIntPipe, Patch, Post, Query, UsePipes, ValidationPipe } from '@nestjs/common';
import { CreatePropertyDto } from './dto/createProperty.dto';
import { IdParamDto } from './dto/idParam.dto';
import { ParseIdPipe } from './pipes/parseIdPipe';
import { ZodValidationPipe } from './pipes/zodValidationPipe';
import { createPropertySchema } from './dto/createPropertyZod.dto';
import type { CreatePropertyZodDto } from './dto/createPropertyZod.dto';

@Controller('property')
export class PropertyController {
    @Get()
    findAll() {
        return "All Properties";
    }

    @Get(":id/:slug")
    findOne(@Param('id', ParseIntPipe) id, @Param('slug') slug: string, @Query('sort', ParseBoolPipe) sort) {
        return { id, slug };
    }

    @Post()
    // @HttpCode(202)
    @UsePipes(new ZodValidationPipe(createPropertySchema))
    
    create(@Body() body: CreatePropertyZodDto) {
        return body;
    }

    @Patch(":id")
    update(
        // @Param() param: IdParamDto,
        //    @Param() {id}: IdParamDto,
        @Param('id', ParseIdPipe) id,
        @Body() body: CreatePropertyDto) {
        return body;
    }

}
