# OTS - One Time Secret

## Demo

![Demo](doc/demo.gif)

## Production

Generate self signed certificate:

`openssl req -x509 -newkey rsa:4096 -keyout vault/config/cert.key -out vault/config/cert.pem -days 36525 -subj "/CN=localhost" -addext "subjectAltName = DNS:localhost,DNS:vault" -nodes`

### Vault token

Do not run the application with a root token. `VAULT_TOKEN` only needs to create the one-time tokens, so give it a dedicated policy:

```hcl
# one-time-secret.hcl
path "auth/token/create" {
  capabilities = ["create", "update"]
}
```

```sh
vault policy write one-time-secret one-time-secret.hcl
vault token create -policy=one-time-secret -period=24h
```

The token is periodic and the application renews it automatically. It must keep the `default` policy, so do not pass `-no-default-policy`.

The one-time tokens handed out in the links only get the `default` policy, which grants access to the token's own cubbyhole. `OTS_VAULT_PREFIX` must therefore point to a path the `default` policy can read and write (the default `cubbyhole/` does).

## Customization

### Favicon

- Generate your icons: <https://favicon.io/favicon-converter/>
- Mount files to docker volume `app/static/icons`

### Logo

- Mount logo to docker volume `app/static/img/logo/logo.png`

### Custom CSS

`app/static/css/custom.css`


### Custom Font

`app/static/font/font.ttf`

## Development

`docker compose -f compose-dev.yml up --build`

### Updates

`go get -u -t ./...`

`go mod tidy`

## Credits

### Project

- [sup3rS3cretMes5age](https://github.com/algolia/sup3rS3cretMes5age)

### Icon

- <a href="https://www.flaticon.com/free-icons/secret" title="secret icons">Secret icons created by juicy_fish - Flaticon</a>