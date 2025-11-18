FROM golang:1.25.3-alpine AS builder

RUN apk add --no-cache git ca-certificates

WORKDIR /app

COPY go.mod go.sum ./
RUN go mod download

COPY . .

RUN CGO_ENABLED=0 GOOS=linux go build -a -ldflags="-w -s" -o /go/bin/app .

# ---

FROM alpine:latest

RUN apk add --no-cache ca-certificates

RUN addgroup -S appuser && adduser -S appuser -G appuser

WORKDIR /home/appuser

COPY --from=builder /go/bin/app .
RUN chown appuser:appuser /home/appuser/app

USER appuser

EXPOSE 8090

ENTRYPOINT ["./app"]
