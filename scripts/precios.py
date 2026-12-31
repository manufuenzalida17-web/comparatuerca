"""Actualiza public/precios.json con precios de neumáticos de tiendas WooCommerce (API pública).
Respeta robots.txt. Si una tienda falla, conserva sus últimos precios con su fecha."""
import json, re, time, html, urllib.request, urllib.robotparser
from datetime import datetime, timezone

STORES = {
    'Venta Store': 'https://ventastore.cl',
    'Bodega del Neumático': 'https://bodegadelneumatico.cl',
}
AGENT = 'ComparaTuercaBot/1.0 (+https://github.com/manufuenzalida17-web/comparatuerca)'
OUTPUT = 'public/precios.json'
MEASURE = re.compile(r'(?<!\d)(\d{3})\s*/\s*(\d{2})\s*(?:Z?R|-)\s*(\d{2})(?!\d)', re.I)


def get(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': AGENT}), timeout=30) as r:
        return r.read()


def allowed(base, url):
    robots = urllib.robotparser.RobotFileParser()
    try:
        robots.parse(get(base + '/robots.txt').decode('utf-8', 'ignore').splitlines())
    except urllib.error.HTTPError as e:
        return e.code == 404
    return robots.can_fetch(AGENT, url)


def parse(store, product):
    name = html.unescape(product['name'])
    found = MEASURE.search(name)
    prices = product['prices']
    price = int(prices['price'] or 0) // 10 ** prices.get('currency_minor_unit', 0)
    if not found or prices.get('currency_code') != 'CLP' or price < 10000 or not product.get('is_in_stock'):
        return None
    return {'tienda': store, 'nombre': name, 'medida': '{}/{} R{}'.format(*found.groups()),
            'precio': price, 'url': product['permalink']}


def scrape(store, base):
    items = []
    for page in range(1, 51):
        url = f'{base}/wp-json/wc/store/v1/products?per_page=100&page={page}'
        if not allowed(base, url):
            raise RuntimeError('robots.txt no lo permite')
        products = json.loads(get(url))
        items += [x for x in (parse(store, p) for p in products) if x]
        if len(products) < 100:
            break
        time.sleep(2)
    if not items:
        raise RuntimeError('no se encontraron neumáticos con precio')
    return items


def main():
    try:
        with open(OUTPUT, encoding='utf-8') as f:
            data = json.load(f)
    except FileNotFoundError:
        data = {'tiendas': {}}
    ok = 0
    for store, base in STORES.items():
        try:
            items = scrape(store, base)
            data['tiendas'][store] = {'actualizado': datetime.now(timezone.utc).isoformat(timespec='seconds'), 'productos': items}
            print(f'{store}: {len(items)} precios')
            ok += 1
        except Exception as e:
            print(f'{store}: ERROR {e}')
    with open(OUTPUT, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=1)
    if not ok:
        raise SystemExit('Ninguna tienda respondió')


if __name__ == '__main__':
    main()
