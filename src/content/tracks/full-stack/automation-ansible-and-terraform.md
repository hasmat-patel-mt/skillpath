---
title: "Checkpoint 12: automate the server"
description: "Create the infrastructure and set it up from files."
order: 13
minutes: 12
level: "Advanced"
quiz:
  - question: "How do Terraform and Ansible usually divide the work?"
    options: ["Terraform creates, Ansible configures", "Ansible creates, Terraform writes code", "Terraform tests, Ansible designs pages"]
    answer: 0
    explain: "One builds the machines and networks, the other sets them up."
  - question: "What should happen when you run a good playbook twice?"
    options: ["The second run changes nothing", "Everything is installed twice", "The server is wiped and rebuilt"]
    answer: 0
    explain: "This property is called being idempotent."
  - question: "What is the point of a dry run?"
    options: ["See the changes before making them", "Make the changes much more quickly", "Delete the servers when finished"]
    answer: 0
    explain: "Review first, then apply."
task: "Rebuild a fresh server using only your files. Note every step you still had to do by hand, then add it to the files."
solution: |
  terraform plan
  terraform apply
  ansible-playbook -i inventory.ini site.yml --check
  ansible-playbook -i inventory.ini site.yml
---

If only you know how the server was set up, you cannot take a holiday.

## Create with Terraform

Terraform describes the server, network and storage. The [cloud and infrastructure as code lesson](/courses/fde-engineering/cloud-and-infrastructure-as-code/) shows how to write it.

## Configure with Ansible

Ansible connects over SSH and brings a server to the state you describe. It runs from Linux, macOS or WSL.

```ini
# inventory.ini
[web]
203.0.113.10 ansible_user=ubuntu
```

```yaml
# site.yml
- hosts: web
  become: true
  tasks:
    - name: Install nginx
      ansible.builtin.apt:
        name: nginx
        state: present
        update_cache: true

    - name: Copy the site settings
      ansible.builtin.copy:
        src: site.conf
        dest: /etc/nginx/conf.d/site.conf
      notify: Reload nginx

  handlers:
    - name: Reload nginx
      ansible.builtin.service:
        name: nginx
        state: reloaded
```

## Start small

Automate the step you repeat most or forget most often. Add more when that one works.

## Key takeaways

- Infrastructure and setup live in Git.
- Running again should be safe.
- Look at the changes before you apply them.
