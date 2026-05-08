import os
import logging
from datetime import datetime

BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
LOG_DIR = os.path.join(BASE_DIR, "logs")
LOG_LEVEL = logging.INFO
LOG_PER_MODULE = True

def get_logger(module_name):
    logger = logging.getLogger(module_name)

    if not logger.handlers:
        try:
            logger.setLevel(LOG_LEVEL)
            
            current_date = datetime.now().strftime("%d-%b-%Y")
            date_folder = os.path.join(LOG_DIR, current_date)
            os.makedirs(date_folder, exist_ok=True)
            
            if LOG_PER_MODULE:
                log_filename = f"{module_name}.log"
            else:
                log_filename = "app.log"
            log_path = os.path.join(date_folder, log_filename)
            file_handler = logging.FileHandler(log_path, encoding='utf-8')
            file_handler.setLevel(LOG_LEVEL)
            console_handler = logging.StreamHandler()
            console_handler.setLevel(LOG_LEVEL)
            
            formatter = logging.Formatter(
                '%(asctime)s - %(name)s - %(levelname)s - %(message)s'
            )
            file_handler.setFormatter(formatter)
            console_handler.setFormatter(formatter)
            logger.addHandler(file_handler)
            logger.addHandler(console_handler)
            
        except Exception as e:
            print(f"Logger setup error: {e}")
            return logging.getLogger("fallback")
    
    return logger
