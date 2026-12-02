CREATE TABLE "public"."pdf_text_highlights" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "business_id" INTEGER NOT NULL,
    "content_id" INTEGER NOT NULL,
    "data" JSONB NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "pdf_text_highlights_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "pdf_text_highlights_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "pdf_text_highlights_business_id_fkey" FOREIGN KEY ("business_id") REFERENCES "public"."business"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE UNIQUE INDEX "pdf_text_highlights_user_id_business_id_content_id_key"
ON "public"."pdf_text_highlights"("user_id", "business_id", "content_id");

CREATE INDEX "pdf_text_highlights_business_id_content_id_idx"
ON "public"."pdf_text_highlights"("business_id", "content_id");
