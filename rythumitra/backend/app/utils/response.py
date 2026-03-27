from typing import Any, Optional
from fastapi.responses import JSONResponse

def success_response(data: Any = None, message: str = "Success", status_code: int = 200) -> JSONResponse:
    content = {
        "status": "success",
        "message": message,
    }
    if data is not None:
        content["data"] = data
        
    return JSONResponse(status_code=status_code, content=content)

def error_response(message: str = "Error", status_code: int = 400, details: Optional[Any] = None) -> JSONResponse:
    content = {
        "status": "error",
        "message": message,
    }
    if details is not None:
        content["details"] = details
        
    return JSONResponse(status_code=status_code, content=content)
