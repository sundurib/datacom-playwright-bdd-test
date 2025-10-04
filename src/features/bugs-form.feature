Feature: Bugs Form Testing
  As a QA tester
  I want to test the bugs form functionality
  So that I can identify and validate form behavior

  Background:
    Given I am on the bugs form page
    And I should see the challenge title "CHALLENGE - Spot the BUGS!"

  Scenario: Verify all form fields are enabled and interactable
    Then the first name field should be editable
    And the last name field should be editable
    And the phone field should be editable
    And the email field should be editable
    And the password field should be editable
    And the country dropdown should be editable
    And the register button should be enabled
    And the terms checkbox should be enabled

  Scenario: Register user with valid data
    When I fill in the following details:
      | field      | value           |
      | firstName  | Bhavana         |
      | lastName   | sunduri         |
      | phone      | 1234567891      |
      | email      | test@test.com   |
      | password   | test@test.com   |
      | country    | New Zealand     |
    And I click the register button
    Then I should see the success message
    And the message should contain "Successfully registered the following information"
    And the registered details should be displayed correctly:
      | field     | value       |
      | firstName | Bhavana     |
      | lastName  | sunduri     |
      | phone     | 1234567891  |
      | country   | New Zealand |
      | email     | test@test.com |

  Scenario: Validate form labels
    Then I should see the correct labels:
      | field    | label                                 |
      | firstName| First Name                           |
      | lastName | Last Name                            |
      | email    | Email address                        |
      | password | Password                             |
      | terms    | I agree with the terms and conditions|
      | country  | Country                              |
      | phone    | Phone Number                         |
