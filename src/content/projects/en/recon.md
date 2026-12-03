---
title: "Recon ASM · Asset inventory and data reliability"
shortTitle: "Recon ASM"
summary: "An authorised asset inventory with change history. PostgreSQL tracks processing attempts and prevents a late worker from overwriting the outcome."
---

## An asset’s history

When reviewing a change in the inventory, I wanted to see earlier observations and leave a note for the next review. Recon ASM keeps that history in PostgreSQL alongside pending jobs and their attempts. Redis wakes workers when work is available. If a notification is lost, workers can check the queue in PostgreSQL again.

## When a worker finishes late

A worker can stall, lose its lease and resume after another worker has picked up the job. To record the outcome, PostgreSQL checks that the lease is still valid and that the owner and attempt number match. A late write from the first worker is rejected before it can change the attempt history. [Job completion code](https://github.com/asaura08/recon-asm/blob/29b3b5f4e4d05bf69ff55fc8e05cf0b25cea9212/src/recon_asm/db.py#L376-L429)

The unit test simulates an update that affects zero rows. It checks that the worker raises `LostJobLease` and stops after that single write attempt. A second test verifies that the query includes the owner, attempt number and lease expiry. [Tests for stale and valid leases](https://github.com/asaura08/recon-asm/blob/29b3b5f4e4d05bf69ff55fc8e05cf0b25cea9212/tests/test_job_leases.py#L38-L57)
