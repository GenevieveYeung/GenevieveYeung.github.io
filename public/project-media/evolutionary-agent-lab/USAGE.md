# resource_allocator — Usage Guide

A short, practical guide to the `resource_allocator` library. This document
describes only the frozen behavior defined in `SPEC.md`; it adds no new
features and changes no names.

## What it does

`resource_allocator` allocates a fixed number of **whole** resource units among
named departments **in proportion to their weights**. You give it a total
number of units and a mapping of department names to weights; it returns a new
dict giving each department a whole number of units. Weights may be any
positive real numbers — they need not be integers and need not sum to 1, only
their ratios matter. The allocation uses the largest-remainder (Hamilton)
method, so the returned units always sum to exactly the requested total.

## Public API

```python
allocate_resources(total_resources: int, weights: Mapping[str, float]) -> dict[str, int]
```

- `total_resources` — an `int` (not a `bool`) and `>= 0`.
- `weights` — a non-empty mapping of non-empty `str` keys to finite real
  numbers strictly greater than 0.
- Returns a new `dict[str, int]` with exactly the same keys as `weights`, in
  the same insertion order, with non-negative values summing to exactly
  `total_resources`.

## Install / import

Standard library only, Python 3.8+. There is no package to install: copy
`resource_allocator.py` next to your script (or onto your `PYTHONPATH`) and
import it.

```python
from resource_allocator import allocate_resources
```

## Examples

### 1. Basic allocation

```python
from resource_allocator import allocate_resources

result = allocate_resources(10, {"A": 1, "B": 1, "C": 1})
print(result)
# {'A': 4, 'B': 3, 'C': 3}  -> sums to exactly 10
```

Each department's exact share is 10/3 ≈ 3.33, so every department gets 3 and
the one leftover unit goes to the first department in insertion order.

### 2. Weights that do not sum to 1

```python
from resource_allocator import allocate_resources

result = allocate_resources(100, {"Sales": 2, "Engineering": 3, "Ops": 5})
print(result)
# {'Sales': 20, 'Engineering': 30, 'Ops': 50}
```

Only the ratios of the weights matter, so weights 2:3:5 (sum 10) behave the
same as 20:30:50.

### 3. Zero total

```python
from resource_allocator import allocate_resources

result = allocate_resources(0, {"A": 1, "B": 1})
print(result)
# {'A': 0, 'B': 0}  -> zero-sum invariant still holds
```

### 4. Error handling with `try` / `except`

Invalid input raises `ValueError` with a clear message (rather than returning
a partial or wrong result):

```python
from resource_allocator import allocate_resources

try:
    allocate_resources(5, {"A": 0})
except ValueError as err:
    print("Rejected:", err)
    # Rejected: weight for 'A' must be strictly > 0; got 0
```

## Validation rules

- `total_resources` must be an `int` and `>= 0`; `bool` is **not** accepted.
- `weights` must be a non-empty mapping (a non-mapping argument raises
  `ValueError`, not `TypeError`).
- Every key must be a non-empty `str`.
- A key must not occur more than once when the mapping is iterated via
  `.items()` (a malformed custom `Mapping` that exposes duplicate keys raises
  `ValueError`; a plain `dict` cannot hold duplicates).
- Every weight must be a finite real number strictly greater than 0; `bool`
  is rejected.
- Any violation raises `ValueError` with a clear, specific message.

## Tie-break rule

When two departments have the same fractional remainder, the leftover unit
goes to the one that appears **earlier in the original insertion order** of the
`weights` mapping. The ordering is stable and deterministic, so equal inputs
always produce identical output, and the input mapping is never mutated.

## Exact-sum guarantee

The Hamilton / largest-remainder method guarantees the exact sum invariant:
for every valid input, the returned integer values sum to exactly
`total_resources`.

## Verification status

An independent 41-test suite (`test_resource_allocator.py`) was authored to
exercise the frozen contract, including the normative edge cases and
property-style checks. However, it **could NOT be executed**: the configured
isolated Python sandbox failed at engine validation on every attempt
(execution: `null`). Therefore no test pass/fail result is claimed yet — the
suite's correctness and the library's conformance remain unverified by
execution at this time.
