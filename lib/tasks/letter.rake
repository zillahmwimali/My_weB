namespace :letter do
  desc "Seal a letter to future you. Type it, then press Ctrl-D. OPENS_ON=YYYY-MM-DD to choose the date (default: a year from today)."
  task seal: :environment do
    opens_on = ENV["OPENS_ON"].present? ? Date.parse(ENV["OPENS_ON"]) : 1.year.from_now.to_date

    puts "Write your letter. It opens on #{opens_on.strftime('%-d %B %Y')}."
    puts "Press Ctrl-D on an empty line when you're done.\n\n"
    body = $stdin.read.to_s.strip

    letter = Letter.create!(body: body, opens_on: opens_on)
    puts "\nSealed. #{letter.days_until_open} days to go."
  rescue ActiveRecord::RecordInvalid => e
    abort "Not sealed: #{e.record.errors.full_messages.to_sentence}"
  end
end
