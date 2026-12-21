# Agentive Payroll

Simple attendance + salary app for the Agentive office. One HTML file, works offline.

**Open it:** https://rakesh267315.github.io/agentive-payroll/

- **Attendance** – import the "Office Attendance" WhatsApp group chat (Export chat → Without media). Tap a day to correct it.
- **Salary** – 30-day month, 1 paid leave a month, 3 lates free then every late = ½ day, login after 2 PM or under 4.5 hours = half day, people who left are paid only for days present. Upcoming days are not counted as absent.
- **Incentive** – sales % above ₹50,000 (2% / 3% plans).
- **Employees** – people who left show as *Offline · left*.

## Your data
Data stays only in the browser you use. It is **not** in this repo. Use **Backup → Download backup** every month and keep the file on Drive. On a new browser, open the app → **Backup → Restore backup**.

## Edit
Change `source/app.html`, then run `node source/build.mjs` to rebuild `index.html` (logo inlined).
