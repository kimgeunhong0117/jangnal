-- 장날 (Jangnal) 초기 데이터베이스 스키마

-- Users 테이블: 사용자 정보
CREATE TABLE IF NOT EXISTS "User" (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE,
  name TEXT,
  image TEXT,
  "kakaoId" TEXT UNIQUE,
  role TEXT DEFAULT 'user' NOT NULL,
  "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
  "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE INDEX IF NOT EXISTS "User_kakaoId_idx" ON "User"("kakaoId");

-- Markets 테이블: 전통시장 정보
CREATE TABLE IF NOT EXISTS "Market" (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  "nameEn" TEXT,
  address TEXT NOT NULL,
  "addressDetail" TEXT,
  sido TEXT NOT NULL,
  sigungu TEXT NOT NULL,
  latitude DOUBLE PRECISION NOT NULL,
  longitude DOUBLE PRECISION NOT NULL,
  phone TEXT,
  "openingRuleType" TEXT NOT NULL,
  "openingRuleData" JSONB NOT NULL,
  "needsVerification" BOOLEAN DEFAULT false NOT NULL,
  "hasParking" BOOLEAN DEFAULT false NOT NULL,
  "hasRestroom" BOOLEAN DEFAULT false NOT NULL,
  "acceptsOnuriCard" BOOLEAN DEFAULT false NOT NULL,
  description TEXT,
  "vworldId" TEXT UNIQUE,
  "lastSyncedAt" TIMESTAMP,
  "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
  "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE INDEX IF NOT EXISTS "Market_sido_sigungu_idx" ON "Market"(sido, sigungu);
CREATE INDEX IF NOT EXISTS "Market_lat_lng_idx" ON "Market"(latitude, longitude);
CREATE INDEX IF NOT EXISTS "Market_openingRuleType_idx" ON "Market"("openingRuleType");

-- Favorites 테이블: 즐겨찾기
CREATE TABLE IF NOT EXISTS "Favorite" (
  id TEXT PRIMARY KEY,
  "userId" TEXT NOT NULL,
  "marketId" TEXT NOT NULL,
  "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
  FOREIGN KEY ("userId") REFERENCES "User"(id) ON DELETE CASCADE,
  FOREIGN KEY ("marketId") REFERENCES "Market"(id) ON DELETE CASCADE,
  UNIQUE("userId", "marketId")
);

CREATE INDEX IF NOT EXISTS "Favorite_userId_idx" ON "Favorite"("userId");
CREATE INDEX IF NOT EXISTS "Favorite_marketId_idx" ON "Favorite"("marketId");

-- Posts 테이블: 게시글
CREATE TABLE IF NOT EXISTS "Post" (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  tag TEXT NOT NULL,
  "isTradePost" BOOLEAN DEFAULT false NOT NULL,
  "tradePrice" INTEGER,
  "tradeStatus" TEXT,
  "authorId" TEXT NOT NULL,
  "marketId" TEXT NOT NULL,
  "viewCount" INTEGER DEFAULT 0 NOT NULL,
  "likeCount" INTEGER DEFAULT 0 NOT NULL,
  "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
  "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
  FOREIGN KEY ("authorId") REFERENCES "User"(id) ON DELETE CASCADE,
  FOREIGN KEY ("marketId") REFERENCES "Market"(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS "Post_marketId_idx" ON "Post"("marketId");
CREATE INDEX IF NOT EXISTS "Post_authorId_idx" ON "Post"("authorId");
CREATE INDEX IF NOT EXISTS "Post_tag_idx" ON "Post"(tag);
CREATE INDEX IF NOT EXISTS "Post_createdAt_idx" ON "Post"("createdAt");

-- Comments 테이블: 댓글
CREATE TABLE IF NOT EXISTS "Comment" (
  id TEXT PRIMARY KEY,
  content TEXT NOT NULL,
  "postId" TEXT NOT NULL,
  "authorId" TEXT NOT NULL,
  "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
  "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
  FOREIGN KEY ("postId") REFERENCES "Post"(id) ON DELETE CASCADE,
  FOREIGN KEY ("authorId") REFERENCES "User"(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS "Comment_postId_idx" ON "Comment"("postId");
CREATE INDEX IF NOT EXISTS "Comment_authorId_idx" ON "Comment"("authorId");

-- Reports 테이블: 신고
CREATE TABLE IF NOT EXISTS "Report" (
  id TEXT PRIMARY KEY,
  reason TEXT NOT NULL,
  description TEXT,
  status TEXT DEFAULT 'pending' NOT NULL,
  "reporterId" TEXT NOT NULL,
  "postId" TEXT,
  "commentId" TEXT,
  "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
  "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
  FOREIGN KEY ("reporterId") REFERENCES "User"(id) ON DELETE CASCADE,
  FOREIGN KEY ("postId") REFERENCES "Post"(id) ON DELETE CASCADE,
  FOREIGN KEY ("commentId") REFERENCES "Comment"(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS "Report_status_idx" ON "Report"(status);
CREATE INDEX IF NOT EXISTS "Report_reporterId_idx" ON "Report"("reporterId");

-- MarketRevision 테이블: 시장 정보 수정 제안
CREATE TABLE IF NOT EXISTS "MarketRevision" (
  id TEXT PRIMARY KEY,
  "marketId" TEXT NOT NULL,
  "proposerId" TEXT NOT NULL,
  "fieldName" TEXT NOT NULL,
  "oldValue" TEXT,
  "newValue" TEXT NOT NULL,
  reason TEXT,
  status TEXT DEFAULT 'pending' NOT NULL,
  "reviewedBy" TEXT,
  "reviewedAt" TIMESTAMP,
  "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
  "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
  FOREIGN KEY ("marketId") REFERENCES "Market"(id) ON DELETE CASCADE,
  FOREIGN KEY ("proposerId") REFERENCES "User"(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS "MarketRevision_marketId_idx" ON "MarketRevision"("marketId");
CREATE INDEX IF NOT EXISTS "MarketRevision_status_idx" ON "MarketRevision"(status);