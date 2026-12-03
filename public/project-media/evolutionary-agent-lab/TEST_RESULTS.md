# TEST_RESULTS.md — independent test suite for `resource_allocator`

Status: **UNEXECUTED** (sandbox engine unavailable) — see "Actual results".
Supersedes all prior TEST_RESULTS.md content.

## 1. Scope and frozen contract

- Task: standalone independent test-author task. Tests treat
  `resource_allocator.py` as a black box and exercise only the single public
  entry point `allocate_resources(total_resources, weights)`.
- Contract source: the corrected, frozen `SPEC.md`
  (sha256 `82601966b0d25deb82b080deb7a0563dd16e76c1e1d7695602e60281a393896d`).
  That SPEC explicitly states:
  > the largest-remainder/Hamilton method is NOT house/population-monotone
  > (the "Alabama paradox" ...). Therefore a test MUST NOT assert strict
  > monotonicity-on-increase as a hard requirement.
- Library under test was **not** edited. `resource_allocator.py` is used
  unchanged at sha256
  `7d9c94e0cda61728300230522ed38d27a3c36e7aacbd7c6f4c8a31a3c99621d0`.

## 2. Exact command

```
python test_resource_allocator.py
```

Run inside the configured isolated Python sandbox (Docker backend
`python@sha256:5e2bdb1b...`, no network, 15 s / 128 MiB limits). The library
must be importable on the same directory as the test file (or set `RA_PATH`):

```
RA_PATH=<dir containing resource_allocator.py> python test_resource_allocator.py
```

Equivalent unittest invocation:
```
python -m unittest -v test_resource_allocator
```

## 3. Change made for the SPEC correction (monotonicity)

`test_property_monotonicity_weight_increase` was the only test changed.

- BEFORE: collected `violations` over 3000 random draws and asserted
  `violations == []` (a HARD failure on any monotonicity violation). This
  contradicted the corrected SPEC.
- AFTER: still draws the same 3000 random cases (performance unchanged). It
  now:
  1. Records every case where raising one department's weight lowers that
     department's allocation.
  2. Prints one informational line:
     `OBSERVATION::monotonicity_weight_increase::sampled=<N> violations=<V> first=<example>`
     where `first` is the first violating example `(total, weights, target,
     before, after)` (or `None`).
  3. Asserts only a reasonable BOUND: violations are a minority of sampled
     cases — `self.assertLess(count * 2, sampled, ...)`.
  4. Still strictly asserts the guaranteed exact-sum invariant on the
     perturbed ("bumped") input inside the same loop.
- No other test was modified. All guaranteed properties remain asserted
  strictly, unchanged:
  - exact sum invariant (2000 random cases + edge cases),
  - non-negativity and integrality,
  - each allocation in `{floor(quota), floor(quota)+1}` and within 1 unit of
    the exact quota,
  - insertion-order tie-break and key-set/order preservation.
- Monotonicity violations are therefore reported as an **informational
  observation, not a defect** (per the frozen SPEC).

## 4. Actual results

```
$ python test_resource_allocator.py
[engine_validation] run_id=2be7e4e330374ab5afc907e693211dc9
execution: null
error: Docker operation failed or exceeded its limit; no host-code fallback
elapsed_seconds: 0.065
```

A control probe (`print("sandbox alive")`) also returned `execution: null`
with the same `engine_validation` error (run_id
`4fb84831d38b4652ae0ae9de64807687`), confirming the failure is the sandbox
engine, not the test file.

Result: **UNEXECUTED — no real pass/fail could be obtained.**
`process_sandbox=false`, `phase="engine_validation"`, `execution=null`,
`artifacts=[]`. No host-code fallback exists, so per the assignment the honest
status is UNEXECUTED. No SUCCESS/FAIL count is claimed; the per-test lines and
SUMMARY below are the *planned* inventory the runner would emit (41 tests),
not observed results.

### Per-test inventory (planned; not observed)

RESULT::<STATUS>::test_resource_allocator.TestValidationErrors.test_negative_total_raises
RESULT::<STATUS>::test_resource_allocator.TestValidationErrors.test_non_int_total_float_raises
RESULT::<STATUS>::test_resource_allocator.TestValidationErrors.test_non_int_total_str_raises
RESULT::<STATUS>::test_resource_allocator.TestValidationErrors.test_bool_total_raises
RESULT::<STATUS>::test_resource_allocator.TestValidationErrors.test_empty_mapping_raises
RESULT::<STATUS>::test_resource_allocator.TestValidationErrors.test_non_mapping_weights_list_raises
RESULT::<STATUS>::test_resource_allocator.TestValidationErrors.test_non_mapping_weights_tuple_raises
RESULT::<STATUS>::test_resource_allocator.TestValidationErrors.test_non_mapping_weights_set_raises
RESULT::<STATUS>::test_resource_allocator.TestValidationErrors.test_non_mapping_weights_string_raises
RESULT::<STATUS>::test_resource_allocator.TestValidationErrors.test_non_mapping_weights_none_raises
RESULT::<STATUS>::test_resource_allocator.TestValidationErrors.test_empty_string_key_raises
RESULT::<STATUS>::test_resource_allocator.TestValidationErrors.test_non_str_key_int_raises
RESULT::<STATUS>::test_resource_allocator.TestValidationErrors.test_non_str_key_none_raises
RESULT::<STATUS>::test_resource_allocator.TestValidationErrors.test_non_str_key_tuple_raises
RESULT::<STATUS>::test_resource_allocator.TestValidationErrors.test_bool_weight_raises
RESULT::<STATUS>::test_resource_allocator.TestValidationErrors.test_zero_weight_raises
RESULT::<STATUS>::test_resource_allocator.TestValidationErrors.test_negative_weight_raises
RESULT::<STATUS>::test_resource_allocator.TestValidationErrors.test_non_finite_weight_inf_raises
RESULT::<STATUS>::test_resource_allocator.TestValidationErrors.test_non_finite_weight_neginf_raises
RESULT::<STATUS>::test_resource_allocator.TestValidationErrors.test_non_finite_weight_nan_raises
RESULT::<STATUS>::test_resource_allocator.TestValidationErrors.test_string_weight_raises
RESULT::<STATUS>::test_resource_allocator.TestEdgeCases.test_total_zero_gives_all_zeros
RESULT::<STATUS>::test_resource_allocator.TestEdgeCases.test_single_department_receives_all
RESULT::<STATUS>::test_resource_allocator.TestEdgeCases.test_total_less_than_departments
RESULT::<STATUS>::test_resource_allocator.TestEdgeCases.test_equal_weights_remainder_tiebreak_insertion_order
RESULT::<STATUS>::test_resource_allocator.TestEdgeCases.test_large_total_exact_sum
RESULT::<STATUS>::test_resource_allocator.TestEdgeCases.test_fractional_weights_not_summing_to_one
RESULT::<STATUS>::test_resource_allocator.TestEdgeCases.test_weights_not_summing_to_one_scaling_invariance
RESULT::<STATUS>::test_resource_allocator.TestEdgeCases.test_input_mapping_not_mutated
RESULT::<STATUS>::test_resource_allocator.TestEdgeCases.test_input_mapping_not_mutated_custom_mapping
RESULT::<STATUS>::test_resource_allocator.TestEdgeCases.test_determinism_repeated_calls
RESULT::<STATUS>::test_resource_allocator.TestEdgeCases.test_output_is_new_dict
RESULT::<STATUS>::test_resource_allocator.TestProperties.test_property_sum_invariant_many_random_inputs
RESULT::<STATUS>::test_resource_allocator.TestProperties.test_property_non_negativity_many_random_inputs
RESULT::<STATUS>::test_resource_allocator.TestProperties.test_property_within_one_of_exact_quota_floor
RESULT::<STATUS>::test_resource_allocator.TestProperties.test_property_higher_weight_gets_at_least_as_many_when_units_ge_departments
RESULT::<STATUS>::test_resource_allocator.TestProperties.test_property_monotonicity_weight_increase
RESULT::<STATUS>::test_resource_allocator.TestProperties.test_property_equal_weights_proportional
RESULT::<STATUS>::test_resource_allocator.TestAmbiguityProbes.test_duplicate_keys_rejected
RESULT::<STATUS>::test_resource_allocator.TestAmbiguityProbes.test_zero_total_is_valid_not_error
RESULT::<STATUS>::test_resource_allocator.TestAmbiguityProbes.test_valueerror_not_typeerror_for_non_mapping

### SUMMARY (planned; not observed)

```
SUMMARY total=41 passed=? failed=? errored=? skipped=?   [UNEXECUTED]
```

### OBSERVATION line (planned emit; not observed due to engine failure)

```
OBSERVATION::monotonicity_weight_increase::sampled=3000 violations=<V> first=<example>
```

Expected: a small minority of the 3000 sampled cases violate monotonicity
(consistent with the SPEC's "not monotone" correction); these are recorded as
information, never as a failure.

## 5. Defect list

1. **[BLOCKING, environment] Isolated Python sandbox engine unavailable.**
   - Severity: blocking for execution; not a defect of the library or tests.
   - Symptom: every `run_python` invocation returns
     `execution: null`, `phase: "engine_validation"`,
     `error: "Docker operation failed or exceeded its limit; no host-code
     fallback"`, `process_sandbox: false`.
   - Minimal reproduction: run `python -c "print('sandbox alive')"` (control
     probe run_id `4fb84831d38b4652ae0ae9de64807687`) — also `execution:
     null`. Then run `python test_resource_allocator.py` (run_id
     `2be7e4e330374ab5afc907e693211dc9`) — same error.
   - Impact: the suite's real pass/fail cannot be obtained in this run; results
     reported honestly as UNEXECUTED.
   - Suggested fix (outside this task's authority): repair/restore the
     `docker_python_v1` backend, then re-run the command in §2 unchanged.

2. **[INFO, not a defect] Monotonicity violations are EXPECTED.**
   - Hamilton/largest-remainder is not monotone (Alabama paradox). The suite
     records violations as an informational observation and asserts only that
     they are a minority; this matches the frozen SPEC and is not a library
     defect.

No defects in `resource_allocator.py` are claimed, because the suite could not
be executed to observe behavior. The library file was not edited.

## 6. Artifacts

- `test_resource_allocator.py` — updated suite (this file's test change only).
- `TEST_RESULTS.md` — this document (supersedes prior content).

Both offered to the requesting/root task. Independent verification is still
required and decides success.
