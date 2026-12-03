"""Resource allocator library.

Allocates a fixed number of whole resource units among named departments in
proportion to their weights, using the largest-remainder (Hamilton) method.

Public API
----------
``allocate_resources(total_resources, weights) -> dict[str, int]``

The module is pure standard library (Python 3.8+), has no global mutable
state, does not mutate its input mapping, and is fully deterministic.
"""

from __future__ import annotations

from collections.abc import Mapping
from fractions import Fraction
from typing import Dict, Mapping as MappingType

__all__ = ["allocate_resources"]


def _describe(value: object) -> str:
    """Return a short, safe description of ``value`` for error messages."""
    try:
        return repr(value)
    except Exception:  # pragma: no cover - defensive, repr should not fail
        return "<unreprable value>"


def _validate_total_resources(total_resources: object) -> int:
    """Validate ``total_resources`` and return it as an ``int``.

    ``bool`` is explicitly rejected even though it is an ``int`` subclass.
    """
    if isinstance(total_resources, bool):
        raise ValueError(
            "total_resources must be an int (bool is not accepted); "
            "got bool: {0}".format(_describe(total_resources))
        )
    if not isinstance(total_resources, int):
        raise ValueError(
            "total_resources must be an int; got {0}: {1}".format(
                type(total_resources).__name__, _describe(total_resources)
            )
        )
    if total_resources < 0:
        raise ValueError(
            "total_resources must be >= 0; got {0}".format(total_resources)
        )
    return total_resources


def _validate_weights(weights: object) -> MappingType:
    """Validate the ``weights`` mapping container and return it unchanged."""
    if not isinstance(weights, Mapping):
        raise ValueError(
            "weights must be a non-empty mapping of str to real number; "
            "got {0}: {1}".format(type(weights).__name__, _describe(weights))
        )
    if len(weights) == 0:
        raise ValueError("weights must be a non-empty mapping; got an empty mapping")
    return weights


def _weight_as_fraction(key: object, value: object) -> Fraction:
    """Validate a single (key, weight) pair and return the weight exactly.

    The weight must be a finite real number strictly greater than zero.
    ``bool``, strings and bytes are rejected explicitly, and any value that
    cannot be represented as an exact rational raises ``ValueError``.
    """
    if not isinstance(key, str):
        raise ValueError(
            "every weight key must be a str; got {0}: {1}".format(
                type(key).__name__, _describe(key)
            )
        )
    if key == "":
        raise ValueError("every weight key must be a non-empty str; got ''")

    if isinstance(value, bool):
        raise ValueError(
            "weight for {0!r} must be a real number (bool is not accepted); "
            "got bool: {1}".format(key, _describe(value))
        )
    if isinstance(value, (str, bytes, bytearray)):
        raise ValueError(
            "weight for {0!r} must be a real number, not {1}: {2}".format(
                key, type(value).__name__, _describe(value)
            )
        )

    try:
        weight = Fraction(value)
    except (TypeError, ValueError, ArithmeticError, OverflowError) as exc:
        raise ValueError(
            "weight for {0!r} must be a finite real number; got {1}: {2} "
            "({3})".format(
                key, type(value).__name__, _describe(value), exc
            )
        ) from exc

    if weight <= 0:
        raise ValueError(
            "weight for {0!r} must be strictly > 0; got {1}".format(
                key, _describe(value)
            )
        )
    return weight


def allocate_resources(
    total_resources: int,
    weights: MappingType[str, float],
) -> Dict[str, int]:
    """Allocate ``total_resources`` whole units proportionally to ``weights``.

    The allocation uses the largest-remainder (Hamilton) method: each
    department first receives the floor of its exact proportional share, then
    the leftover units are handed out one by one, in descending order of the
    fractional part of the exact share, breaking ties by the original
    insertion order of ``weights``.

    Parameters
    ----------
    total_resources:
        Number of whole resource units to distribute. Must be an ``int``
        (``bool`` is rejected) and ``>= 0``.
    weights:
        Non-empty mapping of non-empty ``str`` department names to finite real
        numbers strictly greater than zero. Weights need not be integers and
        need not sum to 1; only their ratios matter. The mapping is never
        mutated.

    Returns
    -------
    dict[str, int]
        A new dict with exactly the same keys as ``weights``, in the same
        insertion order, mapping every department to a non-negative whole
        number of units. The values sum to exactly ``total_resources``.

    Raises
    ------
    ValueError
        If ``total_resources`` is not a non-negative int (``bool`` rejected),
        if ``weights`` is not a non-empty mapping, if any key is not a
        non-empty string, if a key occurs more than once when the mapping is
        iterated via ``.items()`` (malformed ``Mapping`` with duplicate keys),
        or if any weight is not a finite real number strictly greater than
        zero.
    """
    total = _validate_total_resources(total_resources)
    validated = _validate_weights(weights)

    entries = []  # (key, exact_share: Fraction, base_units: int)
    total_weight = Fraction(0)
    seen_keys = set()  # guard against malformed Mappings exposing duplicate keys
    for key, value in validated.items():
        weight = _weight_as_fraction(key, value)
        if key in seen_keys:
            raise ValueError(
                "weights mapping must not contain duplicate keys when iterated "
                "via .items(); key {0!r} occurs more than once".format(key)
            )
        seen_keys.add(key)
        total_weight += weight
        entries.append([key, weight, 0])

    # ``total_weight > 0`` is guaranteed: the mapping is non-empty and every
    # weight is strictly positive.
    for entry in entries:
        exact = Fraction(total) * entry[1] / total_weight
        entry[1] = exact
        entry[2] = exact.numerator // exact.denominator  # exact floor

    allocated = sum(entry[2] for entry in entries)
    remainder_units = total - allocated  # exact integer in [0, len(entries))

    # Descending fractional part; Python's sort is stable, so equal
    # fractional parts keep the original insertion order of ``weights``.
    order = sorted(entries, key=lambda entry: -(entry[1] - entry[2]))

    for entry in order[:remainder_units]:
        entry[2] += 1

    return {entry[0]: entry[2] for entry in entries}
