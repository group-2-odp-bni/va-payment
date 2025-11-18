# Stage 1: Builder - Fokus pada membangun aplikasi
FROM node:20-alpine AS builder
ARG NEXT_PUBLIC_API_URL
WORKDIR /app

# Menginstal dependensi. Menggunakan npm ci untuk build yang lebih cepat dan andal di CI/CD.
# Ini memanfaatkan cache Docker dengan lebih baik. Jika hanya kode yang berubah, layer ini tidak akan dibangun ulang.
COPY package.json package-lock.json* ./
RUN npm ci

# Salin sisa kode aplikasi
COPY . .

# Set environment variable dari build argument sebelum build
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL
# Build aplikasi Next.js untuk produksi
RUN npm run build

# ---

# Stage 2: Runner - Fokus pada image final yang kecil dan aman
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
# PORT akan di-inject oleh Cloud Run, tapi set default yang baik
ENV PORT=3000
# Set HOSTNAME agar server Next.js mau menerima koneksi dari luar kontainer
ENV HOSTNAME="0.0.0.0"

# Buat user non-root untuk keamanan.
# Menggabungkan beberapa perintah RUN menjadi satu untuk mengurangi jumlah layer.
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

# Salin hanya artefak yang diperlukan dari stage builder.
# Ini adalah kunci untuk menjaga image tetap kecil.
# .next/standalone berisi server minimal dan hanya dependensi produksi.
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

# Ganti ke user non-root
USER nextjs

# Expose port yang digunakan aplikasi
EXPOSE 3000

# Perintah untuk menjalankan aplikasi
CMD ["node", "server.js"]
