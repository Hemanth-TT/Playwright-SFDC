Feature: Manage Orders in Shopping Portal

  @smoke @regression
  Scenario: Verify products are present in prdoduct catalog page
    Given User is on th product catalog page
    When User view the list of products
    Then User should see all availble product displayed

  @regression
  Scenario: Verify user can add products to cart
    Given User is on th product catalog page
    When User adds a "4K Monitor1" products to the cart
    Then The product "4K Monitor" should be added to the cart sucessfully

  @P2 @parameterisation
  Scenario Outline: Verify user can add products to cart
    Given User is on th product catalog page
    When User adds a "<productName>" products to the cart
    Then The product "<productName>" should be added to the cart sucessfully

    Examples:
      | productName      |
      | Business Laptop  |
      | Gaming Headset   |
      | Desk Lamp        |
    #Scenario:Verify user can remove the product added in cart
    #Scenerio:Verify user can update the product added in cart
    # Scenario: Verify user can update the quantity of product in cart
    # Scenario: Verify user can place an order sucessfully 
