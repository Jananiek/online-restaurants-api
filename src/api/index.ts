import { Router } from 'express';
import health from './routes/health';
import purchaseOrder from './routes/purchaseOrder';
import restaurant from './routes/restaurant';
import swaggerDoc from './routes/swaggerDoc';
// guaranteed to get dependencies
export default () => {
  const app = Router();
  swaggerDoc(app);
  health(app);
  restaurant(app);
  purchaseOrder(app);

  return app;
};
