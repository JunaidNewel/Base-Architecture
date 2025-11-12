import { Controller, Post, Body, UploadedFile, UseInterceptors } from '@nestjs/common';
import { SharepointService } from './sharepoint.service';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller('sharepoint')
export class SharepointController {
  constructor(private readonly sharepointService: SharepointService) {}

  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  async uploadFile(
    @UploadedFile() file: Express.Multer.File,
    @Body() body: any
  ) {
    return this.sharepointService.uploadFile(file, body);
  }
}
