import { ArgumentMetadata, BadGatewayException, BadRequestException, Injectable, PipeTransform } from "@nestjs/common";

// A custom pipe to parse and validate an ID parameter
@Injectable() // Marking the class as injectable for NestJS's dependency injection 
export class ParseIdPipe implements PipeTransform<string, number> {
    transform(value: string, metadata: ArgumentMetadata): number {
        const val = parseInt(value, 10);
        if (isNaN(val)) throw new BadGatewayException("it must be a number");
        if (val <= 0) throw new BadRequestException("it must be apositive numver");
        return val;
    }
}