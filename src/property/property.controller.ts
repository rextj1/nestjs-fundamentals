import { Body, Controller, Get, HttpCode, Param, ParseBoolPipe, ParseIntPipe, Patch, Post, Query, UsePipes, ValidationPipe } from '@nestjs/common';
import { CreatePropertyDto } from './dto/createProperty.dto';
import { IdParamDto } from './dto/idParam.dto';
import { ParseIdPipe } from './pipes/parseIdPipe';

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
    // @UsePipes(new ValidationPipe( {whitelist: true, forbidNonWhitelisted: true} ))
    // create(@Body(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, groups: ['create'], always: true })) body: CreatePropertyDto) {
    //     return body;
    // }
    create(@Body() body: CreatePropertyDto) {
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
