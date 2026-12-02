import app from './app.js';
import { env } from './config/env.js';

const port = env.PORT;

app.listen(port, () => {
  console.log(`   STREET API running on http://localhost:${port}`);
  console.log(`   Environment: ${env.NODE_ENV}`);
  console.log(`   Client URL:  ${env.CLIENT_URL}`);
});
