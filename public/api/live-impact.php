<?php
require __DIR__ . '/_bootstrap.php';

require_method('GET');

$items = [];
foreach (live_items() as $item) {
    if (($item['status'] ?? '') !== 'approved' || empty($item['src'])) {
        continue;
    }
    $items[] = [
        'id' => $item['id'],
        'src' => $item['src'],
        'width' => $item['width'],
        'height' => $item['height'],
        'caption' => $item['caption'] ?? '',
        'alt' => ($item['caption'] ?? '') !== '' ? $item['caption'] : 'A photograph from a Maithree centre.',
        'approvedAt' => $item['approvedAt'] ?? null,
        'capturedAt' => $item['capturedAt'] ?? $item['submittedAt'] ?? null,
    ];
}
usort($items, function ($a, $b) {
    return strcmp((string) ($b['approvedAt'] ?? ''), (string) ($a['approvedAt'] ?? ''));
});

reply(['ok' => true, 'items' => $items]);
