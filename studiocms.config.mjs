import { defineStudioCMSConfig } from 'studiocms/config';
import md from '@studiocms/md';

export default defineStudioCMSConfig({
  dbStartPage: false,
  plugins: [md()],
  db: {
    dialect: 'postgres'
  }
});
