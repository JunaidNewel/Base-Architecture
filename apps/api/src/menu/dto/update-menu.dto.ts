import { PartialType } from '@nestjs/mapped-types';
import { CreateSidebarMenuDto } from './create-menu.dto';

export class UpdateSidebarMenuDto extends PartialType(CreateSidebarMenuDto) {}
