import dotenv from 'dotenv';
dotenv.config();

import express, { json } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import swaggerUi from 'swagger-ui-express';

import connectDB from './config/db.js';
import corsOptions from './config/corsConfig.js';
import authRoutes from './routes/authRoutes.js';
import errorHandler from './middlewares/errorHandler.js';
import initializeSuperAdminUser from './utils/superAdminInitializer.js';
import { createError } from './utils/errorUtils.js';
import specs from './config/swagger/swaggerConfig.js';
import { projectName } from './utils/constants.js';

const PORT = process.env.PORT || 5000;

const app = express();

app.get('/', (req, res) => {
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${projectName} API</title>
<style>
  * { box-sizing: border-box; }
  body {
    margin: 0;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
    background: radial-gradient(circle at top left, #1e293b, #0f172a 60%);
    color: #e2e8f0;
  }
  .card {
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.08);
    backdrop-filter: blur(6px);
    border-radius: 16px;
    padding: 48px 40px;
    max-width: 480px;
    width: 90%;
    text-align: center;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
  }
  .badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: rgba(34, 197, 94, 0.12);
    color: #4ade80;
    border: 1px solid rgba(74, 222, 128, 0.3);
    padding: 6px 14px;
    border-radius: 999px;
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.02em;
  }
  .badge::before {
    content: '';
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #4ade80;
    box-shadow: 0 0 8px #4ade80;
  }
  h1 {
    margin: 20px 0 6px;
    font-size: 26px;
    font-weight: 700;
    color: #f8fafc;
  }
  p.subtitle {
    margin: 0 0 28px;
    color: #94a3b8;
    font-size: 14px;
  }
  .links {
    display: flex;
    gap: 12px;
    justify-content: center;
    flex-wrap: wrap;
  }
  a.btn {
    text-decoration: none;
    font-size: 14px;
    font-weight: 600;
    padding: 10px 20px;
    border-radius: 10px;
    transition: transform 0.15s ease, opacity 0.15s ease;
  }
  a.btn.primary {
    background: linear-gradient(135deg, #6366f1, #8b5cf6);
    color: #ffffff;
  }
  a.btn.secondary {
    background: rgba(255, 255, 255, 0.06);
    color: #e2e8f0;
    border: 1px solid rgba(255, 255, 255, 0.12);
  }
  a.btn:hover {
    transform: translateY(-2px);
    opacity: 0.92;
  }
  .footer {
    margin-top: 28px;
    font-size: 12px;
    color: #64748b;
  }
</style>
</head>
<body>
  <div class="card">
    <span class="badge">Server Running</span>
    <h1>${projectName} API</h1>
    <p class="subtitle">Version 1.0 &middot; ${process.env.NODE_ENV || 'development'}</p>
    <div class="links">
      <a class="btn primary" href="/api-docs">View API Docs</a>
      <a class="btn secondary" href="/health">Health Check</a>
    </div>
    <div class="footer">&copy; ${new Date().getFullYear()} ${projectName}</div>
  </div>
</body>
</html>`;
    res.send(html);
});

app.get('/health', (req, res) => {
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.status(200).json({ message: 'Server OK' });
});

// ********************* Database *********************
await connectDB();
await initializeSuperAdminUser();

// ********************* Middleware *********************
app.use(helmet());
app.use(cors(corsOptions));
app.use(json());

// Swagger UI assets are loaded from a CDN instead of the local swagger-ui-dist
// files, since Vercel's serverless bundler doesn't pick up files served
// dynamically via express.static.
const SWAGGER_UI_CDN_ORIGIN = 'https://cdn.jsdelivr.net';
const SWAGGER_UI_CDN = `${SWAGGER_UI_CDN_ORIGIN}/npm/swagger-ui-dist@5.32.8`;
app.use(
    '/api-docs',
    helmet({
        contentSecurityPolicy: {
            directives: {
                defaultSrc: ["'self'"],
                scriptSrc: ["'self'", "'unsafe-inline'", SWAGGER_UI_CDN_ORIGIN],
                styleSrc: ["'self'", "'unsafe-inline'", SWAGGER_UI_CDN_ORIGIN],
                imgSrc: ["'self'", 'data:', SWAGGER_UI_CDN_ORIGIN],
            },
        },
    }),
    swaggerUi.serve,
    swaggerUi.setup(specs, {
        customCssUrl: `${SWAGGER_UI_CDN}/swagger-ui.css`,
        customJs: [`${SWAGGER_UI_CDN}/swagger-ui-bundle.js`, `${SWAGGER_UI_CDN}/swagger-ui-standalone-preset.js`],
    })
);

// ********************* Routes *********************
app.use('/auth', authRoutes);

// ********************* 404 - Not Found middleware *********************
app.use((req, res, next) => {
    const err = createError({
        message: '404 - Not Found!',
        statusCode: 404,
        param: 'url',
        location: 'url',
    });
    return next(err);
});

// ********************* Error handler middleware *********************
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
