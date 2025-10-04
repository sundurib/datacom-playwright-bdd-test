Feature: Bugs Form Validation Testing
  As a QA tester
  I want to test form validation with invalid data
  So that I can verify proper error handling

  Background:
    Given I am on the bugs form page

  Scenario Outline: Register user with invalid data
    When I fill in the form with the following details:
      | firstName   | lastName   | phone   | email   | password   | country   |
      | <firstName> | <lastName> | <phone> | <email> | <password> | <country> |
    And I click the register button
    Then I should see the error message "<expectedMessage>"

    Examples:
      | firstName | lastName | phone      | email         | password           | country     | expectedMessage                                        |
      | 1234      | sunduri  | 1234567891 | test@test.com | test@test.com      | New Zealand | First Name should not be numeric                       |
      |           | sunduri  | 1234567891 | test@test.com | test@test.com      | New Zealand | First Name should not be empty                         |
      | @$%%      | sunduri  | 1234567891 | test@test.com | test@test.com      | New Zealand | First Name should not contain special character        |
      | Bhavana   |          | 1234567891 | test@test.com | test@test.com      | New Zealand | Last Name should not be empty                          |
      | Bhavana   | 1234     | 1234567891 | test@test.com | test@test.com      | New Zealand | Last Name should not be numeric                        |
      | Bhavana   | @!#$     | 1234567891 | test@test.com | test@test.com      | New Zealand | Last Name should not contain special character         |
      | Bhavana   | sunduri  |            | test@test.com | test@test.com      | New Zealand | The phone number should contain at least 10 characters!|
      | Bhavana   | sunduri  | 123456789  | test@test.com | test@test.com      | New Zealand | The phone number should contain at least 10 characters!|
      | Bhavana   | sunduri  | abcdefghst | test@test.com | test@test.com      | New Zealand | The phone number should be numeric!                   |
      | Bhavana   | sunduri  | 1234567891 |               | test@test.com      | New Zealand | Email address should not be empty                      |
      | Bhavana   | sunduri  | 1234567891 | testabcc      | test@test.com      | New Zealand | Invalid Email address address format                   |
      | Bhavana   | sunduri  | 1234567891 | !&2@test.com  | test@test.com      | New Zealand | Invalid Email address address format                   |
      | Bhavana   | sunduri  | 1234567891 | test@test.com |                    | New Zealand | The password should contain between [6,20] characters! |
      | Bhavana   | sunduri  | 1234567891 | test@test.com | test@             | New Zealand | The password should contain between [6,20] characters! |
      | Bhavana   | sunduri  | 1234567891 | test@test.com | abcdefghijklmnopqrstuv | New Zealand | The password should contain between [6,20] characters! |

  Scenario: Register user with maximum length password
    When I fill in the form with the following details:
      | firstName | lastName | phone      | email         | password           | country     |
      | Bhavana   | sunduri  | 1234567891 | test@test.com | test@test.com1234567 | New Zealand |
    And I click the register button
    Then I should see the success message
    And the message should contain "Successfully registered the following information"
