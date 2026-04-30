@regression @contact-us
Feature: WebdriverUniversity.com - Contact Us Page

    Background: Background navigation to the Contact Us page
        Given I navigate to the WebdriverUniversity homepage
        When I click on the Contact Us button
        Then I switch to the Contact Us page
    
        Scenario Outline: Valid Contact Us Form Submission- Using Data Table
        And I enter a valid first name <firstName> and last name <lastName>
        And I enter a valid email address "<email>" and a comment "<comment>"
        And I click the Submit button
        Then I should see a success message

        @ignore
        Examples: 
            | firstName | lastName | email                     | comment                      | message                     |
            | John      | Doe      | john.doe@example.com      | This is a test comment       | Thank you for your message! |
            | Jane      | Smith    | jane.smith@example.com    | This is another test comment | Thank you for your message! |
            | Alice     | Johnson  | alice.johnson@example.com | This is a third test comment | Thank you for your message! |
        
        @smoke
        Examples:
            | firstName | lastName | email                     | comment                      | message                     |
            | Jane      | Smith    | jane.smith@example.com    | This is another test comment | Thank you for your message! |
            | Alice     | Johnson  | alice.johnson@example.com | This is a third test comment | Thank you for your message! |

        #@ignore
        Examples:
            | firstName | lastName | email                     | comment                      | message                     |
            | Alice     | Johnson  | alice.johnson@example.com | This is a third test comment | Thank you for your          |