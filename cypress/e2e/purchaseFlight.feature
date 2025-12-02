Feature: Purchase Flight End-to-End Automation

  Scenario Outline: Purchase flight with <testScenario> parameters
    Given I open the BlazeDemo home page
    When I execute purchaseEndToEnd with deptCity "<deptCity>", desCity "<desCity>", flightSeq "<flightSeq>"
    Then the purchase should be successful with status "PendingCapture" and price greater than "$100.00"

    Examples:
      | testScenario            | deptCity | desCity | flightSeq |
      | specific inputs         | Boston   | Berlin  | 2         |
      | all random inputs       |          |         |           |
      | same city validation    | Boston   | Boston  | 1         |
      | invalid flight seq      | Paris    | Berlin  | 0         |
      | custom inputs           | London   | Mexico  | 1         |
