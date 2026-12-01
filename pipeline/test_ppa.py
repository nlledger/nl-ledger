"""Reporting periods read from Public Procurement Agency report headers."""
import unittest

from parse_ppa import period_of


class PeriodTests(unittest.TestCase):
    def test_two_digit_dates(self):
        self.assertEqual(period_of("x.pdf", "REPORTING PERIOD: 03/01/2026 - 03/15/2026"), ("2026-03-01", "2026-03-15"))

    def test_single_digit_day(self):
        # 2026-November-1-15-Contract-Awards-Report.pdf prints its period without leading zeros.
        text = "CONTRACT AWARDS - REPORTING PERIOD: 11/1/2026 - 11/15/2026"
        self.assertEqual(period_of("2026-November-1-15-Contract-Awards-Report.pdf", text), ("2026-11-01", "2026-11-15"))


if __name__ == "__main__":
    unittest.main()
