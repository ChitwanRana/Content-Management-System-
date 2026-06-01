# import redis.asyncio as redis
# from app.core.config import settings
# import json

# class RedisManager:
#     def __init__(self):
#         self.client = redis.from_url(settings.REDIS_URL, decode_responses=True)

#     # 1. OTP Logic
#     async def set_otp(self, email: str, otp: str, ttl: int = 300):
#         await self.client.setex(f"otp:{email}", ttl, otp)

#     async def get_otp(self, email: str):
#         return await self.client.get(f"otp:{email}")

#     # 2. Rate Limiting / Throttling
#     async def is_rate_limited(self, key: str, limit: int, window: int) -> bool:
#         current = await self.client.get(key)
#         if current and int(current) >= limit:
#             return True
        
#         pipe = self.client.pipeline()
#         await pipe.incr(key)
#         await pipe.expire(key, window)
#         await pipe.execute()
#         return False

#     # 3. POST CACHE (We are using caching in get_post only)
#     async def get_cached_post(self, post_id: str):
#         data = await self.client.get(f"post:{post_id}")
#         return json.loads(data) if data else None


#     async def set_cached_post(self, post_id: str, post_data: dict, ttl: int = 300):
#         await self.client.setex(
#             f"post:{post_id}",
#             ttl,
#             json.dumps(post_data)
#         )

#     async def delete_cached_post(self, post_id: str):
#         await self.client.delete(f"post:{post_id}")


#     # 4. JWT Blocklisting
#     async def block_token(self, token_jti: str, expire_in_sec: int):
#         await self.client.setex(f"blocklist:{token_jti}", expire_in_sec, "true")

#     async def is_token_blocked(self, token_jti: str) -> bool:
#         return await self.client.exists(f"blocklist:{token_jti}")
    
#     async def delete_otp(self, email: str):
#         """Deletes the OTP from Redis after successful verification"""
#         await self.client.delete(f"otp:{email}")

# redis_manager = RedisManager()


#-----------------------COPILOT CODE------------------------------
# import redis.asyncio as redis
# from app.core.config import settings


# class RedisClient:
#     def __init__(self):
#         self.redis = redis.from_url(
#             settings.REDIS_URL,
#             decode_responses=True
#         )

#     # ✅ Generic methods
#     async def set(self, key: str, value: str, expire: int = None):
#         await self.redis.set(key, value, ex=expire)

#     async def get(self, key: str):
#         return await self.redis.get(key)

#     async def delete(self, key: str):
#         await self.redis.delete(key)

#     # ✅ OTP methods
#     async def set_otp(self, email: str, otp: str, ttl: int = 300):
#         key = f"otp:{email.lower()}"
#         await self.set(key, otp, ttl)

#     async def get_otp(self, email: str):
#         key = f"otp:{email.lower()}"
#         return await self.get(key)

#     async def delete_otp(self, email: str):
#         key = f"otp:{email.lower()}"
#         await self.delete(key)

#     # ✅ Refresh token tracking (recommended for logout/revocation)
#     async def set_refresh_token(self, user_id: str, token: str, ttl: int):
#         key = f"refresh:{user_id}"
#         await self.set(key, token, ttl)

#     async def get_refresh_token(self, user_id: str):
#         key = f"refresh:{user_id}"
#         return await self.get(key)

#     async def delete_refresh_token(self, user_id: str):
#         key = f"refresh:{user_id}"
#         await self.delete(key)

#     # ✅ Rate limiting (simple version)
#     async def increment_rate_limit(self, key: str, ttl: int):
#         current = await self.redis.incr(key)
#         if current == 1:
#             await self.redis.expire(key, ttl)
#         return current


# # ✅ singleton instance
# redis_client = RedisClient()

#------------------------Updated Code---------------------------------#
import json
import redis.asyncio as redis
from app.core.config import settings

class RedisClient:
    def __init__(self):
        self.client = redis.from_url(settings.REDIS_URL, decode_responses=True)

    #  Generic primitives (From Code 1)
    async def set(self, key: str, value: str, expire: int = None):
        await self.client.set(key, value, ex=expire)

    async def get(self, key: str):
        return await self.client.get(key)

    async def delete(self, key: str):
        await self.client.delete(key)

    #  OTP methods (Normalized like Code 1)
    async def set_otp(self, email: str, otp: str, ttl: int = 300):
        await self.set(f"otp:{email.lower()}", otp, ttl)

    async def get_otp(self, email: str):
        return await self.get(f"otp:{email.lower()}")

    async def delete_otp(self, email: str):
        await self.delete(f"otp:{email.lower()}")

    #  Rate limiting (Atomic & High-Performance like Code 1)
    async def increment_rate_limit(self, key: str, ttl: int) -> int:
        current = await self.client.incr(key)
        if current == 1:
            await self.client.expire(key, ttl)
        return current
    
    async def is_rate_limited(self, key: str, limit: int, window: int) -> bool:
        current = await self.client.incr(key)

        if current == 1:
            await self.client.expire(key, window)

        return current > limit

    #  Post Caching (From Code 2, cleaner execution)
    async def get_cached_post(self, post_id: str):
        data = await self.get(f"post:{post_id}")
        return json.loads(data) if data else None

    async def set_cached_post(self, post_id: str, post_data: dict, ttl: int = 300):
        await self.set(f"post:{post_id}", json.dumps(post_data), ttl)

    async def delete_cached_post(self, post_id: str):
        await self.delete(f"post:{post_id}")

    #  JWT Blocklisting (From Code 2)
    async def block_token(self, token_jti: str, expire_in_sec: int):
        await self.set(f"blocklist:{token_jti}", "true", expire_in_sec)

    async def is_token_blocked(self, token_jti: str) -> bool:
        return await self.client.exists(f"blocklist:{token_jti}") > 0
    
    # Refresh token tracking (recommended for logout/revocation)
    async def set_refresh_token(self, user_id: str, token: str, ttl: int):
        key = f"refresh:{user_id}"
        await self.set(key, token, ttl)

    async def get_refresh_token(self, user_id: str):
        key = f"refresh:{user_id}"
        return await self.get(key)

    async def delete_refresh_token(self, user_id: str):
        key = f"refresh:{user_id}"
        await self.delete(key)

redis_client = RedisClient()

