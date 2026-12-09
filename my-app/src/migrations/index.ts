import * as migration_20251212_030408_add_transfer_id_to_plants from './20251212_030408_add_transfer_id_to_plants';
import * as migration_20260417_152007 from './20260417_152007';
import * as migration_20260702_120000_add_content_custom_field_type from './20260702_120000_add_content_custom_field_type';
import * as migration_20261209_120000_add_freeschool_schedule_calendar_images from './20261209_120000_add_freeschool_schedule_calendar_images';
import * as migration_20261209_180000_calendar_images_month from './20261209_180000_calendar_images_month';
import * as migration_20261209_210000_move_calendar_images_to_calendar_global from './20261209_210000_move_calendar_images_to_calendar_global';

export const migrations = [
  {
    up: migration_20251212_030408_add_transfer_id_to_plants.up,
    down: migration_20251212_030408_add_transfer_id_to_plants.down,
    name: '20251212_030408_add_transfer_id_to_plants',
  },
  {
    up: migration_20260417_152007.up,
    down: migration_20260417_152007.down,
    name: '20260417_152007'
  },
  {
    up: migration_20260702_120000_add_content_custom_field_type.up,
    down: migration_20260702_120000_add_content_custom_field_type.down,
    name: '20260702_120000_add_content_custom_field_type',
  },
  {
    up: migration_20261209_120000_add_freeschool_schedule_calendar_images.up,
    down: migration_20261209_120000_add_freeschool_schedule_calendar_images.down,
    name: '20261209_120000_add_freeschool_schedule_calendar_images',
  },
  {
    up: migration_20261209_180000_calendar_images_month.up,
    down: migration_20261209_180000_calendar_images_month.down,
    name: '20261209_180000_calendar_images_month',
  },
  {
    up: migration_20261209_210000_move_calendar_images_to_calendar_global.up,
    down: migration_20261209_210000_move_calendar_images_to_calendar_global.down,
    name: '20261209_210000_move_calendar_images_to_calendar_global',
  },
];
