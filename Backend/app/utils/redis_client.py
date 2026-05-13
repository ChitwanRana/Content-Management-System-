import redis.asyncio as redis
from app.core.config import settings
import json

class RedisManager:
    def __init__(self):
        self.client = redis.from_url(settings.REDIS_URL, decode_responses=True)

    # 1. OTP Logic
    async def set_otp(self, email: str, otp: str, ttl: int = 300):
        await self.client.setex(f"otp:{email}", ttl, otp)

    async def get_otp(self, email: str):
        return await self.client.get(f"otp:{email}")

    # 2. Rate Limiting / Throttling
    async def is_rate_limited(self, key: str, limit: int, window: int) -> bool:
        """
        key: e.g., 'rate_limit:login:user@email.com' or IP
        limit: max attempts
        window: time in seconds
        """
        current = await self.client.get(key)
        if current and int(current) >= limit:
            return True
        
        pipe = self.client.pipeline()
        await pipe.incr(key)
        await pipe.expire(key, window)
        await pipe.execute()
        return False

    # 3. POST CACHE (We are using caching in get_post only)
    async def get_cached_post(self, post_id: str):
        data = await self.client.get(f"post:{post_id}")
        return json.loads(data) if data else None


    async def set_cached_post(self, post_id: str, post_data: dict, ttl: int = 300):
        await self.client.setex(
            f"post:{post_id}",
            ttl,
            json.dumps(post_data)
        )

    async def delete_cached_post(self, post_id: str):
        await self.client.delete(f"post:{post_id}")


    # 4. JWT Blocklisting
    async def block_token(self, token_jti: str, expire_in_sec: int):
        await self.client.setex(f"blocklist:{token_jti}", expire_in_sec, "true")

    async def is_token_blocked(self, token_jti: str) -> bool:
        return await self.client.exists(f"blocklist:{token_jti}")
    
    async def delete_otp(self, email: str):
        """Deletes the OTP from Redis after successful verification"""
        await self.client.delete(f"otp:{email}")

redis_manager = RedisManager()
