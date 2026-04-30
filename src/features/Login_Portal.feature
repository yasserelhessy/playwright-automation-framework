 @regression @login
 Feature: WebdriverUniversity.com - Login_Portal Page

     Background: Background navigation to the Login Prtal page
#        Given I navigate to the WebdriverUniversity homepage
#        Then I click on the Login Portal button
#        Then I switch to the Login Portal page

         Given I navigate to the WebdriverUniversity Login_Portal page  


     Scenario Outline:Validate Valid and invalid Login feature- Using Data Table
         And I enter a valid User name <userName> and Password <passWord>
         And I click the Login button
         Then I should see a validation message '<message>'
         @smoke
         Examples:
             | userName | passWord | message |
             | webdriver | webdriver123 | validation succeeded |
             | Jane      | Smith    | validation failed |
 
         @only
         Examples:
             | userName | passWord | message |
             | Jane      | Smith    | validation failed9999999 |        
            
