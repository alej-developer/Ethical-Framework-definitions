"""EN: FastAPI application entrypoint with middleware and routing configuration. | ES: Punto de entrada de la aplicacion FastAPI con configuracion de middleware y enrutamiento."""

import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from infrastructure.api.routes import router
from infrastructure.middleware.error_handler import register_error_handlers
from infrastructure.middleware.security_headers import SecurityHeadersMiddleware

_DEFAULT_ALLOWED_ORIGINS = "http://localhost:5173,http://127.0.0.1:5173"


def _parse_allowed_origins() -> list[str]:
    """EN: Read explicit CORS allowlist from ALLOWED_ORIGINS environment variable. | ES: Leer lista blanca explicita de CORS desde la variable de entorno ALLOWED_ORIGINS."""
    raw = os.getenv("ALLOWED_ORIGINS", _DEFAULT_ALLOWED_ORIGINS)
    return [origin.strip() for origin in raw.split(",") if origin.strip() and origin.strip() != "*"]


def create_app() -> FastAPI:
    """EN: Application factory instantiating and configuring the FastAPI instance. | ES: Fabrica de aplicacion que instancia y configura la instancia de FastAPI."""
    app = FastAPI(
        title="AI Ethics Interactive Simulator API",
        description="Clean Architecture REST backend for evaluating AI systems against EU AI Act, IEEE standards, and multidimensional matrix.",
        version="0.2.0",
    )

    # EN: Configure restrictive CORS allowlist (OWASP API8) | ES: Configurar lista blanca restrictiva de CORS (OWASP API8)
    app.add_middleware(
        CORSMiddleware,
        allow_origins=_parse_allowed_origins(),
        allow_credentials=False,
        allow_methods=["GET", "POST", "OPTIONS"],
        allow_headers=["Content-Type", "Accept"],
    )

    # EN: Enforce OWASP defensive HTTP security headers | ES: Aplicar cabeceras defensivas de seguridad HTTP OWASP
    app.add_middleware(SecurityHeadersMiddleware)

    # EN: Register centralized error handling middleware | ES: Registrar middleware centralizado de manejo de errores
    register_error_handlers(app)

    # EN: Include API v1 router | ES: Incluir enrutador de API v1
    app.include_router(router)

    return app


app = create_app()
