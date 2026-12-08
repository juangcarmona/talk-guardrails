## ADDED Requirements

### Requirement: Order validation

The service SHALL reject an empty order.

#### Scenario: An empty order is submitted

- **WHEN** a caller submits an empty order
- **THEN** the service rejects the request
